import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "マユルド" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "マユに こもっている あいだに 受けた 攻撃は 進化しても 忘れずに かならず 仕返しする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ケムッソ" },

	attacks: [
		{
			name: { ja: "どくばり" },
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "てっぺき" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。" },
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
				cardmarket: 563615,
				tcgplayer: 603814,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563615,
				tcgplayer: 603814,
			},
		},
	],
	rarity: "Common",
	dexId: [268],
}

export default card
