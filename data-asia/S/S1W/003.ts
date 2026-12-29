import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "マラカッチ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "マラカスの ような 音を だす。 陽気な リズムに 鳥ポケモンは 驚き 慌て 飛び去っていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "チクッ" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "パワフルニードル" },
			damage: "60×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーの数ぶんコインを投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568516 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [556],
}

export default card
