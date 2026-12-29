import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ゴルーグ" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "ゴルーグを 作った 古代人から 人や ポケモンを 守るように 命令されていると 言われている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴビット" },

	attacks: [
		{
			name: { ja: "ぶちこわす" },
			damage: "60+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "場にスタジアムが出ているなら、60ダメージを追加。その後、そのスタジアムをトラッシュする。" },
		},
		{
			name: { ja: "ゴルーグハンマー" },
			damage: 100,
			cost: ["Psychic", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564096,
				tcgplayer: 603469,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564096 },
		},
	],
	rarity: "Uncommon",
	dexId: [623],
}

export default card
