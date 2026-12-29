import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "カジリガメVMAX" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 320,
	types: ["Water"],
	stage: "VMAX",
	evolveFrom: { ja: "カジリガメV" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "かたいこうら" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "キョダイズツキ" },
			damage: "160+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568817 },
		},
	],
	regulationMark: "D",
	rarity: "Hyper rare",
	dexId: [834],
}

export default card
