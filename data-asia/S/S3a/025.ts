import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "キリンリキ" },
	illustrator: "sowsow",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "尻尾にも 小さな 脳がある。 近寄ると においに 反応して かみついて くるので 注意。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコパワー" },
			cost: ["Psychic"],
			effect: { ja: "ダメカン2個を、相手のポケモンに好きなようにのせる。" },
		},
		{
			name: { ja: "しっぽでさしず" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "のぞむなら、相手に相手自身の手札をすべて山札にもどして切らせる。その場合、相手は山札を4枚引く。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571939 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [203],
}

export default card
