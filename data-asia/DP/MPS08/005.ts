import { Card } from "../../../interfaces"
import Set from "../MPS08"

const card: Card = {
	set: Set,
	name: { ja: "反転世界のギラティナ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "Basic",
	level: "60",

	attacks: [
		{
			name: { ja: "シャドーダイブ" },
			cost: ["Psychic"],
			effect: { ja: "相手のベンチポケモン1匹に、10ダメージ。コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "おにび" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566536,
				tcgplayer: 613770,
			},
		},
	],
	rarity: "None",
	dexId: [487],
}

export default card
