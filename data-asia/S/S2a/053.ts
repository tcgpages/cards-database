import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ボスゴドラ" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 160,
	types: ["Metal"],

	description: { ja: "鋼の ツノで 硬い 岩盤を 突き崩しながら 食料の 鉄を 探して トンネルを 掘る。" },
	stage: "Stage2",
	evolveFrom: { ja: "コドラ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "がんじょう" },
			effect: { ja: "このポケモンのHPがまんたんの状態で、このポケモンがワザのダメージを受けてきぜつするとき、このポケモンはきぜつせず、残りHPが「10」の状態で場に残る。" },
		},
	],

	attacks: [
		{
			name: { ja: "ギガトンスタンプ" },
			damage: 160,
			cost: ["Metal", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570327 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [306],
}

export default card
