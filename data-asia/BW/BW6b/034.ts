import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ドッコラー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "常に 角材を 持ち歩き 土木工事を 手伝う。 育つと 大きな 角材に 持ち替える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なぐりとばす" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "けたぐり" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568481,
				tcgplayer: 601634,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568481 },
		},
	],
	rarity: "Common",
	dexId: [532],
}

export default card
