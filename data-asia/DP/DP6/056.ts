import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "マンムー" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "イノムー" },
	level: 56,

	attacks: [
		{
			name: { ja: "つきまくる" },
			damage: "30×",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: {
				ja: "ウラが出るまでコインを投げ続ける。その結果でよいなら、オモテ×30ダメージ。よくないなら、その結果をすべてなくしてコインを投げなおし、自分にダメージカウンターを2個のせる（それによって自分の残りHPがなくなるなら、ダメージカウンターはのせられず、投げなおしもできない）。この手順は何回でもくりかえせる。",
			},
		},
		{
			name: { ja: "みんなでこうしん" },
			damage: "60+",
			cost: ["Water", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチの「ウリムー」の数×10ダメージ、「イノムー」の数×20ダメージ、「マンムー」の数×40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 5,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690615,
				tcgplayer: 608188,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690615,
				tcgplayer: 608188,
			},
		},
	],
	rarity: "Rare",
	dexId: [473],
}

export default card
