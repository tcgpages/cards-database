import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "サンダースV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "サンダーアロー" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ミサイルばり" },
			damage: "60×",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570540 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [135],
}

export default card
