import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ケッキング" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ヤルキモノ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "なまけがお" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手のポケモン全員は、ポケパワーを使うことができない。" },
		},
	],

	attacks: [
		{
			name: { ja: "はめつのいちげき" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の基本エネルギーを1個トラッシュする。次の自分の番、自分はワザを使うことができない。（トラッシュできないなら、このワザは失敗する。）" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765746 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765746 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [289],
}

export default card
