import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ウルガモス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Grass", "Fire"],

	description: { ja: "火山灰で 地上が 真っ暗に なったとき ウルガモスの 炎が 太陽の かわりに なったという。" },
	stage: "Stage1",
	evolveFrom: { ja: "メラルバ" },

	attacks: [
		{
			name: { ja: "かげろうりんぷん" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。ウラなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "パワーハリケーン" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562569,
				tcgplayer: 603315,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562569 },
		},
	],
	rarity: "Uncommon",
	dexId: [637],
}

export default card
