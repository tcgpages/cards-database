import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "メタグロス" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 170,
	types: ["Metal"],

	description: { ja: "スーパーコンピュータよりも すごい 判断で 相手を 分析し 冷静に 追い詰めていくのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "メタング" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふゆうじば" },
			effect: { ja: "このポケモンがいるかぎり、自分のポケモン全員のにげるためのエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "レッグクエイク" },
			damage: 100,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた進化ポケモンは、ワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571952 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [376],
}

export default card
