import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ジュペッタ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "すてられた ぬいぐるみに おんねんが やどり ポケモンになった。じぶんを すてた こどもを さがしている。" },
	stage: "Stage1",
	evolveFrom: { ja: "カゲボウズ" },
	level: 42,

	attacks: [
		{
			name: { ja: "ゴーストヘッド" },
			cost: [],
			effect: {
				ja: "自分にダメージカウンターを好きなだけのせる（自分の残りHPがなくなるまではのせられない）。その後、自分にのせたダメージカウンターと同じ数のダメージカウンターを、相手にのせる。",
			},
		},
		{
			name: { ja: "うらみつらみ" },
			damage: "40+",
			cost: ["Psychic", "Psychic"],
			effect: {
				ja: "自分のトラッシュに「ジュペッタ」があるなら、40ダメージを追加。その後、自分のトラッシュの「ジュペッタ」を1枚、相手プレイヤーに見せてから、山札にもどし、山札を切る。",
			},
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698844,
				tcgplayer: 605888,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698844,
				tcgplayer: 605888,
			},
		},
	],
	rarity: "Rare",
	dexId: [354],
}

export default card
