import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "レントラーGL LV.X" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "レントラーGL" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "かがやくまなざし" },
			effect: { ja: "自分の番に、このカードを手札から出してポケモンをレベルアップさせたとき、1回使える。相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "フラッシュインパクト" },
			damage: 60,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分のポケモン1匹にも、弱点・抵抗力に関係なく、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594635 },
		},
	],
	rarity: "Classic Collection",
	dexId: [405],
	suffix: "SP",
}

export default card
