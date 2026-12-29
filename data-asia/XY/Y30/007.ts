import { Card } from "../../../interfaces"
import Set from "../Y30"

const card: Card = {
	set: Set,
	name: { ja: "イベルタル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: { ja: "翼と 尾羽を 広げて 赤く 輝くとき 生き物の 命を 吸い取る 伝説の ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "デスウイング" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "自分のトラッシュから悪エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "やみのやいば" },
			damage: 100,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、次の自分の番、このポケモンはワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564400,
				tcgplayer: 605443,
			},
		},
	],
	rarity: "None",
	dexId: [717],
}

export default card
