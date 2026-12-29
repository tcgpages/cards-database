import { Card } from "../../../interfaces"
import Set from "../DPt4-Slp"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "うちゅうが まだ ない ころに さいしょに うまれた ポケモンと しんわの なかで かたられている。" },
	stage: "Basic",
	level: 100,

	attacks: [
		{
			name: { ja: "サイコトリップ" },
			damage: 40,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 675972 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675972,
				tcgplayer: 609410,
			},
		},
	],
	rarity: "None",
	dexId: [493],
}

export default card
