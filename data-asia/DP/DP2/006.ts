import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ベイリーフ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "くびまわりの つぼみから におう スパイシーな かおりは かいだ ひとを げんきに させる。" },
	stage: "Stage1",
	evolveFrom: { ja: "チコリータ" },
	level: 28,

	attacks: [
		{
			name: { ja: "しんかのしげき" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「進化カード」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "はっぱブーメラン" },
			damage: "30×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699000,
				tcgplayer: 605861,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699000,
				tcgplayer: 605861,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [153],
}

export default card
