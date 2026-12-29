import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダV" },
	illustrator: "Saki Hayashiro",
	category: "Pokemon",
	hp: 220,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "おうだんひこう" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ヘビーストーム" },
			damage: 160,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568786 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [373],
}

export default card
