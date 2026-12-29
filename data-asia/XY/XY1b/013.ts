import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ファイアロー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "激しい 戦いで 興奮すると 全身の 羽毛の すきまから 火の粉を 噴き出して 飛行する。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヒノヤコマ" },

	attacks: [
		{
			name: { ja: "ふきあらす" },
			cost: ["Colorless"],
			effect: { ja: "相手は相手自身の手札をすべて山札にもどし、山札を切る。その後、相手は山札を4枚引く。" },
		},
		{
			name: { ja: "フレアドライブ" },
			damage: 100,
			cost: ["Fire", "Fire"],
			effect: { ja: "このポケモンについている炎エネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564440,
				tcgplayer: 603196,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564440,
				tcgplayer: 603196,
			},
		},
	],
	rarity: "Rare",
	dexId: [663],
}

export default card
