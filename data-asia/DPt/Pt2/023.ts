import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "トリトドン ひがしのうみ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "カラナクシ ひがしのうみ" },
	level: 40,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ねんちゃく" },
			effect: { ja: "このポケモンがバトル場からベンチにもどったとき、このポケモンのエネルギーを好きなだけ選び、新しく出したバトルポケモンにつけ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "よびだしウェーブ" },
			cost: ["Colorless"],
			effect: {
				ja: "自分の山札の「トリトドン」を2枚まで選び、「たねポケモン」としてベンチに出す。出したポケモン全員に、ダメージカウンターを、それぞれ2個ずつのせる。その後、山札を切る。",
			},
		},
		{
			name: { ja: "スプラッシュ" },
			damage: 40,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678103,
				tcgplayer: 607185,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678103,
				tcgplayer: 607185,
			},
		},
	],
	rarity: "Rare",
	dexId: [423],
}

export default card
