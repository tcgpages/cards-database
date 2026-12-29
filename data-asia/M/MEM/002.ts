import { Card } from "../../../interfaces"
import Set from "../MEM"

const card: Card = {
	set: Set,
	name: { ja: "ビリジオン" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "素早い 身のこなしで つむじ風の ように 敵を 翻弄し 鋭い ツノで 容赦なく 切り刻む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルドロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を2枚引く。" },
		},
		{
			name: { ja: "ソーラービーム" },
			damage: 110,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709142 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [640],
}

export default card
