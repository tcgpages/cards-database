import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ジーランス" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "１億年間 まったく 姿が 変わっていないのは 生命 として 完成 されているから らしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フォッシルサーチ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から「めずらしい化石」を2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "なみのり" },
			damage: 40,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568722 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [369],
}

export default card
