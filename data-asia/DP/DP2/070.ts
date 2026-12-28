import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ドクロッグ" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "こぶしの トゲからは かすりきずでも いのちを おとすほどの もうどくを ぶんぴつしている。" },
	stage: "Stage1",
	evolveFrom: { ja: "グレッグル" },
	level: 39,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "どくぶくろ" },
			effect: { ja: "相手のどくのポケモンが進化・退化・レベルアップしても、どくは回復しない。" },
		},
	],

	attacks: [
		{
			name: { ja: "こぶしのトゲ" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699064,
				tcgplayer: 605837,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699064,
				tcgplayer: 605837,
			},
		},
	],
	rarity: "Rare",
	dexId: [454],
}

export default card
