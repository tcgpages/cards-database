import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "プリン" },
	illustrator: "Motofumi Fujiwara",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "歌う 歌は 棲む 地方によって 全然 違っている。 中には シャウトするような ものまで あるぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つぶやく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ムーンキック" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568740 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [39],
}

export default card
