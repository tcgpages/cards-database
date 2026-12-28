import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ミブリム" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "生き物の 気持ちを キャッチする。 強い 感情を 浴び続けると くたびれてしまうため 要注意。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みらいよち" },
			cost: ["Psychic"],
			effect: { ja: "自分または相手の山札を上から3枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735199 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [856],
}

export default card
