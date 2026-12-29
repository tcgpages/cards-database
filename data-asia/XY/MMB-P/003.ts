import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "テールナー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "木の枝を 尻尾に 挿している。 尻尾の 毛の 摩擦熱で 枝に 火をつけて 戦う。" },
	stage: "Stage1",
	evolveFrom: { ja: "フォッコ" },

	attacks: [
		{
			name: { ja: "フューチャーアイ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から3枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
		{
			name: { ja: "ファイヤーテール" },
			damage: 40,
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792401,
				tcgplayer: 606394,
			},
		},
	],
	rarity: "None",
	dexId: [654],
}

export default card
