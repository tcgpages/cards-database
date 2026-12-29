import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ドロンチ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "飛行速度は 時速２００キロ。ドラメシヤと いっしょに 戦い 無事に 進化するまで 世話をする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドラメシヤ" },

	attacks: [
		{
			name: { ja: "よびだす" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から「ドラメシヤ」を1枚選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 40,
			cost: ["Psychic", "Psychic"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570223 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [886],
}

export default card
