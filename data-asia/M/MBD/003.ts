import { Card } from "../../../interfaces"
import Set from "../MBD"

const card: Card = {
	set: Set,
	name: { ja: "クレセリア" },
	illustrator: "Raita Kazama",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "飛行するときは ベールのような  羽から 光る 粒子を 出す。  三日月の化身と 呼ばれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みなぎるひかり" },
			cost: ["Psychic"],
			effect: { ja: "自分の山札から「基本超エネルギー」を2枚まで選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "オーロラビーム" },
			damage: 90,
			cost: ["Psychic", "Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 660149 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [488],
}

export default card
