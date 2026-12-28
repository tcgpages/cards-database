import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "エレザード" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "エリマキを 広げて 発電する。 エレザード １匹で 高層ビルで 必要な 電気を 作れるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "エリキテル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "かんそうはだ" },
			effect: { ja: "このポケモンが、相手の水ポケモンから受けるワザのダメージは、「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "はかいこうせん" },
			damage: 60,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601987,
				cardmarket: 553129,
			},
		},
	],
	rarity: "Promo",
	dexId: [695],
}

export default card
