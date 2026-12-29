import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ヤナッキー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "トゲの たくさん ついた 尻尾を 相手に たたきつけて 攻撃。 気性の 激しい ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤナップ" },

	attacks: [
		{
			name: { ja: "いちゃもん" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選ぶ。次の相手の番、このワザを受けたポケモンは、選ばれたワザを使えない。" },
		},
		{
			name: { ja: "ソーラービーム" },
			damage: 70,
			cost: ["Grass", "Grass", "Colorless"],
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
				cardmarket: 564495,
				tcgplayer: 603083,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564495 },
		},
	],
	rarity: "Common",
	dexId: [512],
}

export default card
