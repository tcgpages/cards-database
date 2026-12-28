import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ツボツボ" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "甲羅に 木の実を たくわえている。 襲われないように 岩の 下に こもって じっとしている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きのみひろい" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを5枚まで選び、相手に見せて、山札にもどして切る。" },
		},
		{
			name: { ja: "しめつける" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570187 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [213],
}

export default card
