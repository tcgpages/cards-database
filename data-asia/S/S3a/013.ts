import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ザルードV" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 210,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "しばりつける" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "ジャングルライズ" },
			damage: 100,
			cost: ["Grass", "Grass"],
			effect: { ja: "のぞむなら、自分の手札から基本エネルギーを2枚まで選び、ベンチポケモンに好きなようにつける。その後、つけたポケモンのHPをすべて回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571992 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [893],
}

export default card
