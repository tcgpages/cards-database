import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ゼクロム" },
	illustrator: "hatachu",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: { ja: "しっぽの 内部が モーターのように 回ると 何本もの 稲妻が 発生して 周囲を つらぬく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ワイルドショック" },
			damage: 130,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも60ダメージ。相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571994 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [644],
}

export default card
