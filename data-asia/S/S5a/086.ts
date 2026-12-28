import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモVMAX" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 320,
	types: ["Fire"],
	stage: "VMAX",
	evolveFrom: { ja: "バシャーモV" },

	attacks: [
		{
			name: { ja: "わしづかみ" },
			damage: 60,
			cost: ["Fire"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "ダイブレイズ" },
			damage: 130,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のベンチの「れんげき」のポケモンを2匹まで選び、自分のトラッシュからエネルギーを1枚ずつつける。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570451 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
	dexId: [257],
}

export default card
