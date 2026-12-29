import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "日本代表のピカチュウ" },
	illustrator: "adidas enjin project",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "尻尾を 立てて まわりの 様子を 探っていると ときどき 雷が 尻尾に 落ちてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "えんじん" },
			cost: ["Lightning"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「20」回復する。" },
		},
		{
			name: { ja: "ハットトリック" },
			damage: "50×",
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601955,
				cardmarket: 552949,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
