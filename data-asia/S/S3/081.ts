import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Colorless"],
	stage: "VMAX",
	evolveFrom: { ja: "ボーマンダV" },

	attacks: [
		{
			name: { ja: "ツインソニック" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン2匹に、それぞれ40ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ダイウイング" },
			damage: 240,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ダイウイング」が使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568787 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [373],
}

export default card
