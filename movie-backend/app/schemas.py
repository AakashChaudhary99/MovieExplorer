from pydantic import BaseModel
from datetime import date

class MovieListItem(BaseModel):
    id: int
    title: str
    image: str | None = None
    director_name: str
    release_year: int

    class Config:
        from_attributes = True

class ActorBrief(BaseModel):
    id: int
    name: str

class GenreBrief(BaseModel):
    name: str

class MovieDetailResponse(BaseModel):
    id: int
    title: str
    release_year: int
    director_name: str
    director_id: int
    image: str | None = None
    actors: list[ActorBrief]
    genre: list[GenreBrief]

    class Config:
        from_attributes = True

class ActorListItem(BaseModel):
    id: int
    name: str
    dob: date

    class Config:
        from_attributes = True

class ActorMovieBrief(BaseModel):
    id: int
    title: str

class ActorDetailResponse(BaseModel):
    id: int
    name: str
    dob: date
    movies: list[ActorMovieBrief]

    class Config:
        from_attributes = True

class DirectorMovieBrief(BaseModel):
    id: int
    name: str
    image: str | None = None

class DirectorDetailResponse(BaseModel):
    id: int
    name: str
    movies: list[DirectorMovieBrief]

    class Config:
        from_attributes = True
