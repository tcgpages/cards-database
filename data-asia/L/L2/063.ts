import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "エンテイ&ライコウLEGEND" },
	illustrator: "Shinji Higuchi & Sachiko Eba",
	category: "Pokemon",
	hp: 140,
	types: ["Fire", "Lightning"],
	stage: "Basic",
	suffix: "Legend",

	attacks: [
		{
			name: { ja: "ばくごうのうず" },
			damage: 90,
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "サンダーフォール" },
			cost: ["Lightning", "Colorless"],
			effect: {
				ja: "このポケモンについているエネルギーをすべてトラッシュし、ポケパワーを持つおたがいのポケモン全員に、それぞれ80ダメージ。このワザのダメージは弱点・抵抗力の計算をしない。",
			},
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }, { type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669065,
				tcgplayer: 608857,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669065 },
		},
	],
	rarity: "LEGEND",
	dexId: [244, 243],
}

export default card
