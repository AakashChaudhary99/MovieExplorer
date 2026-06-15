from fastapi import APIRouter, Depends, HTTPException, Query
from app.database import get_session
from app.models import Actor, MoviesActor
from sqlmodel import Session, select, text
from app.schemas import ActorListItem, ActorDetailResponse

router = APIRouter(prefix="/actor", tags=["Actors"])

@router.get(
    '/',
    response_model=list[ActorListItem],
    summary="Get all actors",
    description="Retrieve a list of actors with optional filters for movies they starred in or genres they performed in."
)
def get_actors(
    movie: str = Query(None, description="Filter actors by the title of movie they starred in (partial match)"),
    genre: str = Query(None, description="Filter actors by the name of genre they performed in (partial match)"),
    session: Session = Depends(get_session)
):
    statement = """
    select distinct a.id, a.name, a.dob
    from actor a
    left join moviesactor ma on a.id = ma.actor_id
    left join movie m on ma.movie_id = m.id
    left join moviesgenre mg on m.id = mg.movie_id
    left join genre g on mg.genre_id = g.id
    where 1=1
    """
    params = {}
    
    if movie:
        statement += " AND LOWER(m.title) LIKE LOWER(:movie)"
        params["movie"] = f"%{movie}%"
        
    if genre:
        statement += " AND LOWER(g.name) LIKE LOWER(:genre)"
        params["genre"] = f"%{genre}%"
        
    data = session.exec(text(statement), params=params).mappings().all()
    return data

@router.get(
    '/{id}',
    response_model=ActorDetailResponse,
    summary="Get actor details by ID",
    description="Retrieve detailed info about a specific actor, including their name, date of birth, and the list of movies they starred in."
)
def get_actor_details(id: str, session: Session = Depends(get_session)):
    statement = text("""
        select
            a.id,
            a.name,
            a.dob,
            m.id as movie_id,
            m.title
        from actor a
        join moviesactor ma
            on a.id = ma.actor_id
        join movie m
            on ma.movie_id = m.id
        where a.id = :id
    """)

    data = session.exec(statement, params={"id": id}).mappings().all()
    if not data:
        raise HTTPException(status_code=404, detail="Actor not found")
    resp_obj = {
        "id": data[0].id,
        "name": data[0].name,
        "dob": data[0].dob,
        "movies": []
    }

    for d in data:
        resp_obj['movies'].append({"id": d['movie_id'], "title": d['title']})

    return resp_obj