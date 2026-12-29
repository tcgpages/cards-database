import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "カラサリス" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "糸に ついた 朝露を 飲んで 進化の ときを 待ち続ける。 硬い 繭が 攻撃を 防ぐ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ケムッソ" },

	attacks: [
		{
			name: { ja: "いとをはく" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563613,
				tcgplayer: 603865,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563613,
				tcgplayer: 603865,
			},
		},
	],
	rarity: "Common",
	dexId: [266],
}

export default card
