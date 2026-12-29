import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ポットデス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "アンティークの ポットに 棲みつく。 ほとんどが 贋作だが ごくまれに 真作が 見つかる ことも。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤバチャ" },

	attacks: [
		{
			name: { ja: "おちゃかい" },
			cost: ["Colorless"],
			effect: { ja: "おたがいのプレイヤーは、それぞれ山札を2枚引く。" },
		},
		{
			name: { ja: "ポルターガイスト" },
			damage: "50×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の手札を見て、その中にあるトレーナーズの枚数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568541 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [855],
}

export default card
