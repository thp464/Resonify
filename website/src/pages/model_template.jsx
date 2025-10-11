import '../styles/global.css'
import Instance_Card from '../components/instance_card'


function Model_Template() {
    const artists = [
        ['Tanya Tagaq', 'Inuit Throat Singing', 45000, 'Inuktitut/English', true, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVy9BszyPmj2T1lEFSGCavJlMZwAVKLNAbww&s"],
        ['Bomba Estéreo', 'Cumbia/Electronic', 850000, 'Spanish', true, "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQrDq7qNZzfC8Ue1VFTpfcGhoM46mzR2ZTPOw9MQ7TYlHxktC93DgauPvT9FXTFoAv-h2BK2XXBN7ILPKRZDo4NQRYMn-BJjzDTW2lVfTrU0w"],
        ['Tash Sultana', 'Loop Pedal/Indie', 1200000, 'English', true, "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQNhxYY-ZgNONFAdYLVRcToFEPPD3_367vqP1NhauBJzcbwjvR1BStxtlR2raIqQhtTFiUH5o-hJkhrYiZNlS9S0hkmcAtteB6O20laeg6O"]
    ];
    const keyNames = ['Name', 'Genre', 'Popularity', 'Language', 'Has Upcoming Events'];    
  return (
    <div className="container text-center mt-5 pt-5">
        <h1 className="text-center mb-4 mt-5">Artists</h1>
        <p className="text-center text-muted mb-5">
            Total: {artists.length} underserved artists
        </p>
        <div className="row g-4">
            <div className="col-md-4">
                <Instance_Card keyNames={keyNames} values={artists[0]} />
            </div>
            <div className="col-md-4">
                <Instance_Card keyNames={keyNames} values={artists[1]} />
            </div>
            <div className="col-md-4">
                <Instance_Card keyNames={keyNames} values={artists[2]} />
            </div>
        </div>
    </div>
  );
}

export default Model_Template;