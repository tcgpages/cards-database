import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ゴチルゼル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "強力な サイコパワーの 影響で ゴチルゼルの 周囲の 空間が ねじれ 何万光年も 遠くの 星空が 映る。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴチミル" },

	attacks: [
		{
			name: { ja: "ほろびのせんこく" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、相手のバトルポケモンをきぜつさせる。" },
		},
		{
			name: { ja: "ようじゅつ" },
			damage: "40+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569095,
				tcgplayer: 601534,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569095 },
		},
	],
	rarity: "Uncommon",
	dexId: [576],
}

export default card
