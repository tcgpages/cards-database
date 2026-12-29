import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "一晩中 走っていられる スタミナを もつ。 活発で 散歩の 相手は たいへん。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぜんりょくパンチ" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571967 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [447],
}

export default card
