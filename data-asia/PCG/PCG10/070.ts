import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ヤルキモノ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ナマケロ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "はんげき" },
			effect: { ja: "このポケモンが、バトル場で相手のワザによるダメージを受けたとき（このポケモンがきぜつしても）、そのワザを使ったポケモンにダメージカウンターを1個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "おそいかかる" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765745 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765745 },
		},
	],
	rarity: "Uncommon",
	dexId: [288],
}

export default card
