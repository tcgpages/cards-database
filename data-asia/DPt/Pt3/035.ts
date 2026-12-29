import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "エンペルトFB" },
	illustrator: "Hiroki Fuchino",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Basic",
	level: 50,

	attacks: [
		{
			name: { ja: "らんすいりゅう" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のエネルギーを1個、相手の別のポケモンにつけ替える。（相手のポケモンが1匹なら、この効果はなくなる。）" },
		},
		{
			name: { ja: "エスコート" },
			damage: "40+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "この番に、自分が手札から「サポーター」を出して使っていたなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677575,
				tcgplayer: 607419,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677575,
				tcgplayer: 607419,
			},
		},
	],
	rarity: "Rare",
	dexId: [395],
	suffix: "SP",
}

export default card
