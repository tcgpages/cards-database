import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "グレイシアV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ひょうけつかくせい" },
			cost: ["Water"],
			effect: { ja: "このポケモンから進化するカードを、自分の山札から1枚選び、このポケモンにのせて進化させる。そして山札を切る。" },
		},
		{
			name: { ja: "ホワイトアウト" },
			damage: 120,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "場に出ているスタジアムをトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570538 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [471],
}

export default card
