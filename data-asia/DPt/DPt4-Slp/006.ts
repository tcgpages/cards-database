import { Card } from "../../../interfaces"
import Set from "../DPt4-Slp"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "くらやみに うかぶ えがおの しょうたいは ひとに のろいを かけて よろこぶ ゲンガーだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴースト" },
	level: 46,

	attacks: [
		{
			name: { ja: "ねらいうち" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、40ダメージ。" },
		},
		{
			name: { ja: "どくづき" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+30" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675970 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675970,
				tcgplayer: 609408,
			},
		},
	],
	rarity: "None",
	dexId: [94],
}

export default card
