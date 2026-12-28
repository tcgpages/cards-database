import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "キングドラ" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "シードラ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "しぶきをあげる" },
			effect: { ja: "自分の番に1回使える。相手のポケモン1匹にダメカンを1個のせる。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ドラゴンスチーム" },
			damage: 60,
			cost: ["Water"],
			effect: { ja: "相手の場に炎ポケモンがいるなら、このワザのダメージは「20」になる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669012,
				tcgplayer: 608809,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 669012,
				tcgplayer: 608809,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669012 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669012 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [230],
	suffix: "Prime",
}

export default card
