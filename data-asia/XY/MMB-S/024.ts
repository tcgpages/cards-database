import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "サザンドラ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Dragon"],

	description: { ja: "両腕の 頭は 脳みそを 持たない。 ３つの 頭で すべてを 食べつくし 破壊してしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジヘッド" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "あくのしょうどう" },
			effect: { ja: "自分のトラッシュから悪エネルギーを1枚選び、自分のバトルポケモンにつける。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "クレイジーヘッズ" },
			damage: 130,
			cost: ["Psychic", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 792351 },
		},
	],
	rarity: "None",
	dexId: [635],
}

export default card
