import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "ブラッキーVMAX" },
	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 310,
	types: ["Darkness"],
	stage: "VMAX",
	evolveFrom: { ja: "ブラッキーV" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ダークシグナル" },
			effect: { ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ダイアーク" },
			damage: 160,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570557 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
	dexId: [197],
}

export default card
