import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ムックル" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "むしポケモンを ねらって 野山を 大勢の 群れで 飛び回る。 鳴き声が とても やかましい。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "スカイサーカス" },
			effect: { ja: "この番、自分の手札から「とりつかい」を出して使っていたなら、このポケモンがワザを使うためのエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "するどいめ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札から好きなカードを2枚まで選び、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568788 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [396],
}

export default card
