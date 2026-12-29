import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ダンバル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じりょくせん" },
			damage: 10,
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、相手の基本エネルギーを1個選び、相手の別のポケモンにつけ替える。（相手のポケモンが1匹なら、この効果はなくなる。）" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765741 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765741 },
		},
	],
	rarity: "Common",
	dexId: [374],
}

export default card
