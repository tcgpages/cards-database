import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "プラスル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エネプラス" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札から雷エネルギーを1枚選び出し、自分のポケモンにつける。" },
		},
		{
			name: { ja: "せんこうだん" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613634,
				cardmarket: 571036,
			},
		},
	],
	rarity: "Promo",
	dexId: [311],
}

export default card
