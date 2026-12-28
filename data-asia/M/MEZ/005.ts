import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "レパルダス" },
	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: { ja: "神出鬼没な ポケモン。 美しい スタイルと 毛並みが 多くの トレーナーを ひきつける。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョロネコ" },

	attacks: [
		{
			name: { ja: "ついげきクロー" },
			damage: "20×",
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×20ダメージ。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 90,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709132 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [510],
}

export default card
