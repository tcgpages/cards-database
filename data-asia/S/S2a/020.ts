import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ヒンバス" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "見た目が 悪いので 人気はないが 脅威の 生命力が あり 研究対象には なっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひとやすみ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570293 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [349],
}

export default card
