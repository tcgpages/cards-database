import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "エンペルト" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "プライドを 傷つける 者は 流氷をも  切断する 翼で 真っ二つに する。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポッタイシ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ダイビングドロー" },
			effect: { ja: "自分の手札を1枚選び、トラッシュする。その後、自分の山札を2枚引く。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "アタックコマンド" },
			damage: "10×",
			cost: ["Water"],
			effect: { ja: "おたがいの場にいるポケモンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569254,
				tcgplayer: 601378,
			},
		},
	],
	rarity: "Rare",
	dexId: [395],
}

export default card
