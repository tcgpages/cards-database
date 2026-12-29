import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ムウマージ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "じゅもんの ような あやしい なきごえで あいてを くるしめる。 しんしゅつきぼつの ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムウマ" },

	attacks: [
		{
			name: { ja: "ねむりのおまじない" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ポルターガイスト" },
			damage: "30×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の手札を見て、その中の「グッズ」「サポーター」「スタジアム」の枚数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669026,
				tcgplayer: 608820,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669026 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669026 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669026 },
		},
	],
	rarity: "Rare",
	dexId: [429],
}

export default card
