import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ココドラ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "体を 覆う 鋼の よろいは 進化するとき ポロリと はがれ落ち 新しい よろいが 作られる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570325 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [304],
}

export default card
