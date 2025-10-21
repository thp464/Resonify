# install necessary packages
install:
	cd website && npm install

# run website
run:
	cd website && npm run start

clean:
	rm -rf website/src/__pycache__
	rm -rf website/src/data/__pycache__

# Test Pipeline